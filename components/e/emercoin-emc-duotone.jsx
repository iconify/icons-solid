import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/k/k473eq9ve.css';
import '../../css/e/e-ycsdbhc.css';
import '../../css/u/uqcsyrbyw.css';
import '../../css/c/cvpu_9tvn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="k473eq9ve"/></g><path class="e-ycsdbhc"/><path class="uqcsyrbyw"/><path class="cvpu_9tvn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emercoin-emc-duotone"} {...others} />);
}

export default Component;
