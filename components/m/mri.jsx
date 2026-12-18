import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lh927c4ae.css';
import '../../css/c/cg7-prfop.css';
import '../../css/d/dolew7b0o.css';
import '../../css/q/q3eo6wbms.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="lh927c4ae"/><path class="cg7-prfop"/><rect class="dolew7b0o"/><path class="q3eo6wbms"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mri"} {...others} />);
}

export default Component;
