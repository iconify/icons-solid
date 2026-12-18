import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/km5zlpppx.css';
import '../../css/b/b2pwcsgvp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="km5zlpppx"/><path class="b2pwcsgvp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:currency-bitcoin"} {...others} />);
}

export default Component;
