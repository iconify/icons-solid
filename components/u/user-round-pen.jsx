import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aj8dctbdc.css';
import '../../css/r/rzcskettu.css';
import '../../css/u/un5uoccwb.css';
import '../../css/b/b1dd65a6t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="aj8dctbdc"/><path class="rzcskettu"/><path class="un5uoccwb"/><path class="b1dd65a6t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-round-pen"} {...others} />);
}

export default Component;
