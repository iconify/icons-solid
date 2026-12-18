import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fq357qdej.css';
import '../../css/w/w_sufdbzy.css';
import '../../css/s/stz2ey6cy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fq357qdej"/><circle class="w_sufdbzy"/><circle class="stz2ey6cy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:whistle"} {...others} />);
}

export default Component;
