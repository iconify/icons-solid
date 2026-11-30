import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/d/drjc9s_0e.css';
import '../../css/b/b2ugsvb3t.css';
import '../../css/q/qi_losz2w.css';
import '../../css/b/bre0c-b1o.css';
import '../../css/e/eq7zyqb-k.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGEKYKLtUo" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="drjc9s_0e"/></mask></defs><g mask="url(#SVGEKYKLtUo)"><path class="b2ugsvb3t"/></g><path class="qi_losz2w"/><path class="bre0c-b1o"/><path class="eq7zyqb-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:memory-stick"} {...others} />);
}

export default Component;
