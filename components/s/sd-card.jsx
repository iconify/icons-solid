import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bl72cuv9g.css';
import '../../css/e/efptrrbyb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bl72cuv9g"/><path class="efptrrbyb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sd-card"} {...others} />);
}

export default Component;
