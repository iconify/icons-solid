import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dl1pcl4yi.css';
import '../../css/b/b9bhaxb2v.css';
import '../../css/v/v8vtu966j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dl1pcl4yi"/><path class="b9bhaxb2v"/><path class="v8vtu966j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pi"} {...others} />);
}

export default Component;
