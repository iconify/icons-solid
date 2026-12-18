import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sdeww7byz.css';
import '../../css/b/bjbvkokyp.css';
import '../../css/w/wb86v-_cb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sdeww7byz"/><path class="bjbvkokyp"/><path class="wb86v-_cb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scan-search"} {...others} />);
}

export default Component;
