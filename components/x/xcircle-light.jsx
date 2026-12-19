import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rwd8s8wiz.css';
import '../../css/n/n-f4u0bhb.css';
import '../../css/a/ajh5hhr6h.css';
import '../../css/l/lxonvoghw.css';
import '../../css/c/cggsdxx6r.css';
import '../../css/e/e8_w7g7_x.css';

const viewBox = {"width":64,"height":64};
const content = `<circle class="rwd8s8wiz"/><circle class="n-f4u0bhb"/><path class="ajh5hhr6h"/><circle class="lxonvoghw"/><circle class="cggsdxx6r"/><path class="e8_w7g7_x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:xcircle-light"} {...others} />);
}

export default Component;
