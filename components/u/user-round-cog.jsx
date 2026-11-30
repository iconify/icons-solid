import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m708e7bau.css';
import '../../css/o/o-lrzi39s.css';
import '../../css/l/lhpc97bpo.css';
import '../../css/a/aq7tgtbnp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m708e7bau"/><path class="o-lrzi39s"/><path class="lhpc97bpo"/><path class="aq7tgtbnp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-round-cog"} {...others} />);
}

export default Component;
