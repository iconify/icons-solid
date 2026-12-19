import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ot_kpt_vb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ot_kpt_vb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:live-photo-off"} {...others} />);
}

export default Component;
