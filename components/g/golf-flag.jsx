import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xs8mb5bzy.css';
import '../../css/v/vdu4nqrfr.css';
import '../../css/z/z4653xtox.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xs8mb5bzy"/><path class="vdu4nqrfr"/><path class="z4653xtox"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:golf-flag"} {...others} />);
}

export default Component;
