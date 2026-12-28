import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o6c8hhb7l.css';
import '../../css/u/ukbmkwb7s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o6c8hhb7l"/><path class="ukbmkwb7s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:candy"} {...others} />);
}

export default Component;
