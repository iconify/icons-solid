import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dbrlx4buh.css';
import '../../css/z/zpqjvyjjs.css';
import '../../css/o/ohz1ypbli.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dbrlx4buh"/><path class="zpqjvyjjs"/><path class="ohz1ypbli"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-charge-twotone"} {...others} />);
}

export default Component;
