import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ul76g4dya.css';
import '../../css/g/gb23e2pet.css';
import '../../css/d/d9zbd3bjk.css';
import '../../css/w/wz-5kvmjl.css';
import '../../css/y/yrapaabcc.css';
import '../../css/m/mjw66_h3i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ul76g4dya wm-shadow"/><path class="gb23e2pet wm-k"/><path class="d9zbd3bjk wm-k"/><path class="wm-k wz-5kvmjl"/><path class="wm-k yrapaabcc"/><path class="mjw66_h3i wm-shine"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:circle-dashed"} {...others} />);
}

export default Component;
