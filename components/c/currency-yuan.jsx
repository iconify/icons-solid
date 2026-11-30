import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nr0kl4opm.css';
import '../../css/v/v1aso4bhj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nr0kl4opm"/><path class="v1aso4bhj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:currency-yuan"} {...others} />);
}

export default Component;
