import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/to-5kdesz.css';
import '../../css/n/n3gdx1bsf.css';
import '../../css/j/jft9l3pbv.css';
import '../../css/h/hebatj4qa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="to-5kdesz"><path class="n3gdx1bsf"/><path class="jft9l3pbv"/><path class="hebatj4qa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:image-favorite"} {...others} />);
}

export default Component;
