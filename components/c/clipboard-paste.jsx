import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b84jhpkfl.css';
import '../../css/h/hz8wvvbco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b84jhpkfl"/><path class="hz8wvvbco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:clipboard-paste"} {...others} />);
}

export default Component;
