import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z2f49ubtf.css';
import '../../css/v/v8uxizbqe.css';
import '../../css/e/e31ca-g3z.css';
import '../../css/b/bpq1wdbya.css';
import '../../css/c/cjzjt3btl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="z2f49ubtf"/><circle class="v8uxizbqe"/><path class="e31ca-g3z"/><circle class="bpq1wdbya"/><path class="cjzjt3btl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:go-kart"} {...others} />);
}

export default Component;
