import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bzve9wkrb.css';
import '../../css/z/zmam35iih.css';
import '../../css/a/a1e44cc0a.css';
import '../../css/w/wp9whxxzc.css';
import '../../css/d/d9t7jgbci.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bzve9wkrb"/><path class="zmam35iih"/><path class="a1e44cc0a"/><path class="wp9whxxzc"/><path class="d9t7jgbci"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:alarm-clock"} {...others} />);
}

export default Component;
