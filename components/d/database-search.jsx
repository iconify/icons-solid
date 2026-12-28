import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mo6kqw8qr.css';
import '../../css/b/bizvep4js.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mo6kqw8qr"/><path class="bizvep4js"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:database-search"} {...others} />);
}

export default Component;
