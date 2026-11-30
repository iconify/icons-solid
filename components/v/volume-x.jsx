import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fs8_-1bad.css';
import '../../css/j/j9txq5b8q.css';
import '../../css/v/vt_55g9-w.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="fs8_-1bad"/><path class="j9txq5b8q"/><path class="vt_55g9-w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:volume-x"} {...others} />);
}

export default Component;
