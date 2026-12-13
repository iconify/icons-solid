import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u8u9_5smu.css';
import '../../css/k/k9jkqk5wa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><rect class="u8u9_5smu"/><path class="k9jkqk5wa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:clipboard-minus"} {...others} />);
}

export default Component;
