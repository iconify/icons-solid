import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gqw3n3b-d.css';
import '../../css/b/b1kqu9bdo.css';
import '../../css/b/b5hgoib7a.css';
import '../../css/i/idj-zvtjl.css';
import '../../css/b/bwo-clbid.css';
import '../../css/v/v515dcp2q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gqw3n3b-d"/><path class="b1kqu9bdo"/><path class="b5hgoib7a"/></g><path class="idj-zvtjl"/><path class="bwo-clbid"/><path class="v515dcp2q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3dcube-duotone"} {...others} />);
}

export default Component;
