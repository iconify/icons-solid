import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wtyp9vbfu.css';
import '../../css/d/d4d2tcwcl.css';
import '../../css/k/ksn6rklqg.css';
import '../../css/v/vupm76kui.css';
import '../../css/v/vrns-fb-z.css';
import '../../css/w/wofd6kb-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wtyp9vbfu"/><circle class="d4d2tcwcl"/><circle class="ksn6rklqg"/><path class="vupm76kui"/><circle class="vrns-fb-z"/><circle class="wofd6kb-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:speaker-group"} {...others} />);
}

export default Component;
