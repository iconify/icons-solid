import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y6l6sbbus.css';
import '../../css/l/luun27lju.css';
import '../../css/w/wk72y-byt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y6l6sbbus"/><path class="luun27lju"/><path class="wk72y-byt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:fingerprint"} {...others} />);
}

export default Component;
