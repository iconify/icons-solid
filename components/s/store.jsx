import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kfoit7boz.css';
import '../../css/d/dd52g2-0t.css';
import '../../css/o/ov_5l3n9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kfoit7boz"/><path class="dd52g2-0t"/><path class="ov_5l3n9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:store"} {...others} />);
}

export default Component;
