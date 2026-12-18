import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ngscdw6ji.css';
import '../../css/z/zp5277bok.css';
import '../../css/v/veaz9nc9f.css';
import '../../css/v/v4apigl1r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ngscdw6ji"/><path class="zp5277bok"/><path class="veaz9nc9f"/><path class="v4apigl1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-edit"} {...others} />);
}

export default Component;
