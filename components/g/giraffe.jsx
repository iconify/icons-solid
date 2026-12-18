import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/niiam7ckg.css';
import '../../css/s/s2r1flzql.css';
import '../../css/g/gq2mheg9a.css';
import '../../css/h/hgpgc_bhx.css';
import '../../css/o/oe-5n0buq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="niiam7ckg"/><circle class="s2r1flzql"/><circle class="gq2mheg9a"/><circle class="hgpgc_bhx"/><path class="oe-5n0buq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:giraffe"} {...others} />);
}

export default Component;
