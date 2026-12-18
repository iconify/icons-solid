import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ngscdw6ji.css';
import '../../css/t/t_o8fcc0s.css';
import '../../css/t/tkcqj95dn.css';
import '../../css/z/z9bselbro.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ngscdw6ji"/><path class="t_o8fcc0s"/><path class="tkcqj95dn"/><path class="z9bselbro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-add"} {...others} />);
}

export default Component;
