import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zvlr6tb5f.css';
import '../../css/e/e078asb7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zvlr6tb5f"/><path class="e078asb7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-archive-broken"} {...others} />);
}

export default Component;
