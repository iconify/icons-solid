import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tsgxu1b4y.css';
import '../../css/x/xbd0g1shf.css';
import '../../css/j/jgwjrgqxv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tsgxu1b4y"><path class="xbd0g1shf"/><path class="jgwjrgqxv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:eraser"} {...others} />);
}

export default Component;
