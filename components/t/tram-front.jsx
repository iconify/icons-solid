import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/mnp5uk6-t.css';
import '../../css/o/o4ahp3bgf.css';
import '../../css/i/i3hdpr7zf.css';
import '../../css/z/zjzzqeb5x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="mnp5uk6-t"/><path class="o4ahp3bgf"/><path class="i3hdpr7zf"/><path class="zjzzqeb5x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:tram-front"} {...others} />);
}

export default Component;
