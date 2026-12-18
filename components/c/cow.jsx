import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nng3fwwhp.css';
import '../../css/s/sokvoklly.css';
import '../../css/x/x6yqsmk_f.css';
import '../../css/c/cm8pgab5i.css';
import '../../css/y/yzp7_2b0h.css';
import '../../css/z/zr14nbcij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nng3fwwhp"/><path class="sokvoklly"/><path class="x6yqsmk_f"/><circle class="cm8pgab5i"/><circle class="yzp7_2b0h"/><path class="zr14nbcij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cow"} {...others} />);
}

export default Component;
