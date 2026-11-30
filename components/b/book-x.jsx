import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qld8_my9n.css';
import '../../css/p/p_2qw7b5a.css';
import '../../css/v/v1uugz1ug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qld8_my9n"/><path class="p_2qw7b5a"/><path class="v1uugz1ug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-x"} {...others} />);
}

export default Component;
