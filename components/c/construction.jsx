import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s6kwzzd5d.css';
import '../../css/l/lz2nadcwv.css';
import '../../css/v/vd2fl2huy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s6kwzzd5d"/><path class="lz2nadcwv"/><path class="vd2fl2huy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:construction"} {...others} />);
}

export default Component;
