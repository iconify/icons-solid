import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/pzmgp_bql.css';
import '../../css/h/h81grfqvz.css';
import '../../css/n/njhe0qbhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><g class="n52mgrb1s"><path class="pzmgp_bql"/><path class="h81grfqvz"/></g><path class="njhe0qbhb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-tag-twotone"} {...others} />);
}

export default Component;
