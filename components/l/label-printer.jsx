import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/adnlp8-cy.css';
import '../../css/g/ghcgxl93r.css';
import '../../css/u/umzom8b6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="adnlp8-cy"/><rect class="ghcgxl93r"/><line x1="8.5" x2="15.5" y1="17.5" y2="17.5"/><path class="umzom8b6d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:label-printer"} {...others} />);
}

export default Component;
