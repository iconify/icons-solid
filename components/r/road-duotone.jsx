import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aa4nuq7fl.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/w/ww8er7opi.css';
import '../../css/i/icp673bbo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="aa4nuq7fl"/><path class="ffs26fbkv"/><path class="ww8er7opi"/><path class="icp673bbo"/><path class="aa4nuq7fl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:road-duotone"} {...others} />);
}

export default Component;
