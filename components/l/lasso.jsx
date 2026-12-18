import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dii4cwb5z.css';
import '../../css/b/b_s3_xb0e.css';
import '../../css/i/iticx65-u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dii4cwb5z"/><path class="b_s3_xb0e"/><path class="iticx65-u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lasso"} {...others} />);
}

export default Component;
