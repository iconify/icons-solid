import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/ram3dfbvt.css';
import '../../css/y/yfobi5bpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ram3dfbvt"/><path class="yfobi5bpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:clock-x"} {...others} />);
}

export default Component;
