import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ia3jebfbe.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s6oq2_b4c.css';
import '../../css/v/vs93s8bdh.css';
import '../../css/d/dpi1_ubfn.css';
import '../../css/v/v9jppu4tc.css';
import '../../css/s/syzo7hzij.css';
import '../../css/s/sk6kanc9o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ia3jebfbe secondary"/><g class="dt0cm9dhy primary"><path class="s6oq2_b4c"/><path class="vs93s8bdh"/><path class="dpi1_ubfn"/><path class="v9jppu4tc"/><path class="syzo7hzij"/><path class="sk6kanc9o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:ubuntu-duo"} {...others} />);
}

export default Component;
