import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/adm5quhcn.css';
import '../../css/d/dsdv4u-lo.css';
import '../../css/b/b10w_8bnw.css';
import '../../css/a/a1u3edbow.css';
import '../../css/q/qwag-nbfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="adm5quhcn"/><path class="dsdv4u-lo"/><path class="b10w_8bnw"/><path class="a1u3edbow"/><path class="qwag-nbfa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cube-add"} {...others} />);
}

export default Component;
