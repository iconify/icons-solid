import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/adm5quhcn.css';
import '../../css/b/b10w_8bnw.css';
import '../../css/d/dsdv4u-lo.css';
import '../../css/a/a1u3edbow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="adm5quhcn"/><path class="b10w_8bnw"/><path class="dsdv4u-lo"/><path class="a1u3edbow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cube-minus"} {...others} />);
}

export default Component;
