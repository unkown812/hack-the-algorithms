import * as vscode from 'vscode';
import {
  VIEW_EXPLORER_ID,
  COMMAND_OPEN_DASHBOARD,
  COMMAND_OPEN_AI_ASSISTANT,
  COMMAND_OPEN_PRACTICE,
  COMMAND_OPEN_ALGORITHM_LIBRARY,
  COMMAND_OPEN_ONBOARDING,
} from '../../shared/constants';
import { getAllAlgorithms } from '../../core/algorithms';

/** Icons for each algorithm category. Falls back to 'folder' for unknown categories. */
const CATEGORY_ICONS: Record<string, string> = {
  searching: 'search',
  sorting: 'list-ordered',
  'greedy': 'zap',
  'divide-and-conquer': 'git-branch',
  'dynamic-programming': 'refresh',
  backtracking: 'debug-step-back',
  'graph-algorithms': 'type-hierarchy',
  'string-matching': 'symbol-string',
};

export class AlgorithmExplorerProvider
  implements vscode.TreeDataProvider<AlgorithmExplorerItem>, vscode.Disposable
{
  private _onDidChangeTreeData = new vscode.EventEmitter<
    AlgorithmExplorerItem | undefined | null | void
  >();
  readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

  constructor(context: vscode.ExtensionContext) {
    context.subscriptions.push(this);
  }

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: AlgorithmExplorerItem): vscode.TreeItem {
    return element;
  }

  getChildren(
    element?: AlgorithmExplorerItem
  ): vscode.ProviderResult<AlgorithmExplorerItem[]> {
    const algorithms = getAllAlgorithms();

    if (!element) {
      // ── Top-level quick-action items ──────────────────────────────────────
      const dashboardItem = new AlgorithmExplorerItem(
        'quick-dashboard',
        'Dashboard',
        vscode.TreeItemCollapsibleState.None
      );
      dashboardItem.iconPath = new vscode.ThemeIcon('home');
      dashboardItem.tooltip = 'Open the main learning dashboard';
      dashboardItem.command = {
        command: COMMAND_OPEN_DASHBOARD,
        title: 'Open Dashboard',
      };

      const libraryItem = new AlgorithmExplorerItem(
        'quick-library',
        'Algorithm Library',
        vscode.TreeItemCollapsibleState.None
      );
      libraryItem.iconPath = new vscode.ThemeIcon('library');
      libraryItem.tooltip = 'Browse all algorithms with theory, pseudocode and complexity';
      libraryItem.command = {
        command: COMMAND_OPEN_ALGORITHM_LIBRARY,
        title: 'Open Algorithm Library',
      };

      const playgroundItem = new AlgorithmExplorerItem(
        'quick-playground',
        'Code Playground',
        vscode.TreeItemCollapsibleState.None
      );
      playgroundItem.iconPath = new vscode.ThemeIcon('terminal');
      playgroundItem.tooltip =
        'Write, compile, run and debug C implementations with the local GCC toolchain';
      playgroundItem.command = {
        command: COMMAND_OPEN_DASHBOARD,
        title: 'Open Code Playground',
        arguments: ['playground'],
      };

      const practiceItem = new AlgorithmExplorerItem(
        'quick-practice',
        'Practice Centre',
        vscode.TreeItemCollapsibleState.None
      );
      practiceItem.iconPath = new vscode.ThemeIcon('beaker');
      practiceItem.tooltip =
        'Quizzes, coding challenges, practical preparation and your progress';
      practiceItem.command = {
        command: COMMAND_OPEN_PRACTICE,
        title: 'Open Practice Centre',
      };

      const assistantItem = new AlgorithmExplorerItem(
        'quick-ai',
        'AI Learning Assistant',
        vscode.TreeItemCollapsibleState.None
      );
      assistantItem.iconPath = new vscode.ThemeIcon('comment-discussion');
      assistantItem.tooltip =
        'Ask about algorithms, code, complexity, visualization steps and exams';
      assistantItem.command = {
        command: COMMAND_OPEN_AI_ASSISTANT,
        title: 'Open AI Learning Assistant',
      };

      const progressItem = new AlgorithmExplorerItem(
        'quick-progress',
        'My Progress',
        vscode.TreeItemCollapsibleState.None
      );
      progressItem.iconPath = new vscode.ThemeIcon('graph');
      progressItem.tooltip =
        'View learning statistics, achievements and revision recommendations';
      progressItem.command = {
        command: COMMAND_OPEN_DASHBOARD,
        title: 'Open Progress',
        arguments: ['progress'],
      };

      const onboardingItem = new AlgorithmExplorerItem(
        'quick-onboarding',
        'Onboarding Tour',
        vscode.TreeItemCollapsibleState.None
      );
      onboardingItem.iconPath = new vscode.ThemeIcon('rocket');
      onboardingItem.tooltip = 'Take a guided tour of all learning modules';
      onboardingItem.command = {
        command: COMMAND_OPEN_ONBOARDING,
        title: 'Open Onboarding Tour',
      };

      // ── Algorithm categories (collapsible) ────────────────────────────────
      const categories = [...new Set(algorithms.map((a) => a.category))];
      const categoryItems = categories.map((category) => {
        const item = new AlgorithmExplorerItem(
          `category:${category}`,
          category.charAt(0).toUpperCase() + category.slice(1).replace(/-/g, ' '),
          vscode.TreeItemCollapsibleState.Collapsed
        );
        item.iconPath = new vscode.ThemeIcon(CATEGORY_ICONS[category] ?? 'folder');
        item.tooltip = `${algorithms.filter((a) => a.category === category).length} algorithm(s) in this category`;
        return item;
      });

      return [
        dashboardItem,
        libraryItem,
        playgroundItem,
        practiceItem,
        assistantItem,
        progressItem,
        onboardingItem,
        ...categoryItems,
      ];
    }

    // ── Children of a category item ───────────────────────────────────────
    if (element.id.startsWith('category:')) {
      const categoryId = element.id.slice('category:'.length);
      return algorithms
        .filter((a) => a.category === categoryId)
        .map(
          (algo) =>
            new AlgorithmExplorerItem(
              algo.id,
              algo.name,
              vscode.TreeItemCollapsibleState.None,
              algo
            )
        );
    }

    return [];
  }

  dispose(): void {
    this._onDidChangeTreeData.dispose();
  }
}

export class AlgorithmExplorerItem extends vscode.TreeItem {
  constructor(
    public readonly id: string,
    public readonly label: string,
    public readonly collapsibleState: vscode.TreeItemCollapsibleState,
    public readonly algorithm?: { id: string; name: string }
  ) {
    super(label, collapsibleState);

    if (algorithm) {
      this.command = {
        command: COMMAND_OPEN_DASHBOARD,
        title: 'Open Algorithm',
        arguments: [algorithm.id],
      };
      this.iconPath = new vscode.ThemeIcon('book');
      this.tooltip = `Open ${algorithm.name} in the DAA Learning Companion`;
      this.description = algorithm.id;
    }
  }
}

export function registerProviders(context: vscode.ExtensionContext): void {
  const provider = new AlgorithmExplorerProvider(context);

  const disposable = vscode.window.registerTreeDataProvider(VIEW_EXPLORER_ID, provider);

  context.subscriptions.push(disposable);
}
