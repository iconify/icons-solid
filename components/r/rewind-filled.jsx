import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bkolsxyyq.css';
import '../../css/p/pz16xacpd.css';
import '../../css/n/nseiozbgb.css';
import '../../css/y/y9arhtm8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bkolsxyyq"/><path class="pz16xacpd"/><path class="nseiozbgb"/><path class="y9arhtm8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rewind-filled"} {...others} />);
}

export default Component;
