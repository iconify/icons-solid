import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dx2tnnbld.css';
import '../../css/t/t0xlz7zgs.css';
import '../../css/x/xbl9q9bgm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dx2tnnbld"/><path class="t0xlz7zgs"/><path class="xbl9q9bgm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:mail-setting-01"} {...others} />);
}

export default Component;
