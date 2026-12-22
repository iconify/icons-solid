import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/stcrm3bzi.css';
import '../../css/v/vtljtablb.css';
import '../../css/s/s45gizz2c.css';
import '../../css/a/adj1zibtd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="stcrm3bzi"/><path class="vtljtablb"/><path class="s45gizz2c"/><path class="adj1zibtd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clock-arrow-up"} {...others} />);
}

export default Component;
