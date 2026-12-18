import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htjunliwb.css';
import '../../css/n/n659v9y1i.css';
import '../../css/c/c0ldqsizp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="htjunliwb"/><path class="n659v9y1i"/><path class="c0ldqsizp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layout-template"} {...others} />);
}

export default Component;
