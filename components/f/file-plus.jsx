import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vvyoxxb8g.css';
import '../../css/v/vft0ptgll.css';
import '../../css/o/owflafbyb.css';
import '../../css/i/idia3yrow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vvyoxxb8g"/><path class="vft0ptgll"/><path class="owflafbyb"/><path class="idia3yrow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-plus"} {...others} />);
}

export default Component;
