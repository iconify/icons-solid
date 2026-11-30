import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nl329xbnb.css';
import '../../css/w/wpm7etbjt.css';
import '../../css/p/phc8137po.css';
import '../../css/a/ar4uzraji.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nl329xbnb"/><path class="wpm7etbjt"/><path class="phc8137po"/><path class="ar4uzraji"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:briefcase-business"} {...others} />);
}

export default Component;
