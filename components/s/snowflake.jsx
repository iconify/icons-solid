import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/sguknebfg.css';
import '../../css/u/u41d7g14x.css';
import '../../css/n/n_ej8u00d.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGkg4hobTh" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="sguknebfg"/></mask></defs><g mask="url(#SVGkg4hobTh)"><path class="u41d7g14x"/></g><path class="n_ej8u00d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:snowflake"} {...others} />);
}

export default Component;
