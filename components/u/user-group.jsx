import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bnl0__-_x.css';
import '../../css/h/h9knwilih.css';
import '../../css/u/uqj-3qvys.css';
import '../../css/v/v9unidcnn.css';
import '../../css/v/v1f0qjzqm.css';
import '../../css/l/lhgwj1blb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bnl0__-_x"/><path class="h9knwilih"/><path class="uqj-3qvys"/><path class="v9unidcnn"/><path class="v1f0qjzqm"/><path class="lhgwj1blb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-group"} {...others} />);
}

export default Component;
