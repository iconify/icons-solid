import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/g/g_iyx94qa.css';
import '../../css/c/c1kn7f8yf.css';
import '../../css/c/cibj5pwcl.css';
import '../../css/z/zfoiyxb7g.css';
import '../../css/p/p02x9ubmx.css';
import '../../css/h/hhu1du52n.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="g_iyx94qa"/><circle class="c1kn7f8yf"/><g class="cibj5pwcl"><path class="zfoiyxb7g"/><path class="p02x9ubmx"/><path class="hhu1du52n"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:southern-african-development-community"} {...others} />);
}

export default Component;
