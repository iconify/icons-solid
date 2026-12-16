import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r0utfzj8c.css';
import '../../css/r/rkg4wzbwx.css';
import '../../css/m/m4hs_n3yj.css';
import '../../css/p/pozl01zku.css';
import '../../css/n/n2wyo1bkm.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="r0utfzj8c"/><path class="rkg4wzbwx"/><path class="m4hs_n3yj"/><path class="pozl01zku"/><path class="n2wyo1bkm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:openshift"} {...others} />);
}

export default Component;
