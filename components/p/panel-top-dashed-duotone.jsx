import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/h/haty87bmy.css';
import '../../css/c/caj08rbhy.css';
import '../../css/z/zdyxhqbxu.css';
import '../../css/k/kv2acr0sd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="haty87bmy"/><path class="caj08rbhy"/><path class="zdyxhqbxu"/><path class="kv2acr0sd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:panel-top-dashed-duotone"} {...others} />);
}

export default Component;
