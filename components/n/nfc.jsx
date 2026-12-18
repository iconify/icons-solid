import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xs58eccax.css';
import '../../css/r/r7z9d9bul.css';
import '../../css/p/p9ttufbqf.css';
import '../../css/o/o2wtzobeo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xs58eccax"/><path class="r7z9d9bul"/><path class="p9ttufbqf"/><path class="o2wtzobeo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:nfc"} {...others} />);
}

export default Component;
