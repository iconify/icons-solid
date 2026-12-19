import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sbs_rgbhs.css';
import '../../css/n/ngw_1yxcx.css';
import '../../css/d/d9fpbgyjb.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="sbs_rgbhs"/><path class="ngw_1yxcx"/><path class="d9fpbgyjb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:etcd-wordmark"} {...others} />);
}

export default Component;
