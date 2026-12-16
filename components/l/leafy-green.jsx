import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zhsl3acbt.css';
import '../../css/a/avxvc7bhm.css';
import '../../css/z/zqq75vuqi.css';
import '../../css/b/b5_1dcbci.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow zhsl3acbt"/><path class="avxvc7bhm wm-shadow"/><path class="zqq75vuqi"/><path class="b5_1dcbci"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:leafy-green"} {...others} />);
}

export default Component;
